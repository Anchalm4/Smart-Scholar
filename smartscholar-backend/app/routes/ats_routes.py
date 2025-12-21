from fastapi import APIRouter, UploadFile, File, Form, HTTPException
import pdfplumber
import docx2txt
import re

from sentence_transformers import SentenceTransformer, util
from sklearn.feature_extraction.text import TfidfVectorizer

router = APIRouter(prefix="/ats", tags=["ATS Checker"])

# Load model once (IMPORTANT)
model = SentenceTransformer("all-MiniLM-L6-v2")


# ------------------------
# Extract text
# ------------------------
def extract_text(file: UploadFile):
    if file.filename.endswith(".pdf"):
        with pdfplumber.open(file.file) as pdf:
            return "\n".join(page.extract_text() or "" for page in pdf.pages)

    elif file.filename.endswith(".docx"):
        return docx2txt.process(file.file)

    else:
        raise HTTPException(status_code=400, detail="Only PDF and DOCX allowed")


def clean_text(text: str):
    text = text.lower()
    text = re.sub(r"[^a-zA-Z0-9\s]", " ", text)
    text = re.sub(r"\s+", " ", text)
    return text.strip()


# ------------------------
# Semantic ATS Score
# ------------------------
def semantic_ats_score(resume_text: str, jd_text: str):
    resume_embedding = model.encode(resume_text, convert_to_tensor=True)
    jd_embedding = model.encode(jd_text, convert_to_tensor=True)

    similarity = util.cos_sim(resume_embedding, jd_embedding)
    return float(similarity[0][0]) * 100


# ------------------------
# Keyword gap analysis
# ------------------------
def keyword_gap_analysis(resume_text: str, jd_text: str, top_n=20):
    vectorizer = TfidfVectorizer(
        stop_words="english",
        ngram_range=(1, 2),
        max_features=top_n
    )

    vectorizer.fit([jd_text])
    jd_keywords = vectorizer.get_feature_names_out()

    missing = [kw for kw in jd_keywords if kw not in resume_text]
    return list(missing)


# ------------------------
# MAIN ATS API (LEVEL 3)
# ------------------------
@router.post("/score")
async def ats_score(
    jd_text: str = Form(...),
    file: UploadFile = File(...)
):
    resume_text = extract_text(file)

    resume_clean = clean_text(resume_text)
    jd_clean = clean_text(jd_text)

    if len(jd_clean.split()) < 30:
        raise HTTPException(
            status_code=400,
            detail="Job description is too short"
        )

    score = semantic_ats_score(resume_clean, jd_clean)
    missing_keywords = keyword_gap_analysis(resume_clean, jd_clean)

    return {
        "ats_score": int(score),
        "missing_keywords": missing_keywords,
        "resume_text_preview": resume_text[:600]
    }

