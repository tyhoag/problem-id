import streamlit as st
import json
from datetime import datetime
from pathlib import Path

DATA_FILE = Path(__file__).parent / "problems_data.json"

def load_problems():
    if DATA_FILE.exists():
        with open(DATA_FILE, "r") as f:
            return json.load(f)
    return []

def save_problems(problems):
    with open(DATA_FILE, "w") as f:
        json.dump(problems, f, indent=2)

def add_problem(title, description, frequency):
    problems = load_problems()
    problems.append({
        "title": title,
        "description": description,
        "frequency": frequency,
        "created_at": datetime.now().isoformat()
    })
    save_problems(problems)

st.title("Problem Tracker")

# Add new problem
st.header("Add Problem")
with st.form("problem_form", clear_on_submit=True):
    title = st.text_input("Title")
    description = st.text_area("Description")
    frequency = st.slider("Frequency Rating", 1, 10, 5, help="How often does this problem occur?")

    if st.form_submit_button("Add Problem"):
        if title.strip():
            add_problem(title.strip(), description.strip(), frequency)
            st.success("Problem added!")
            st.rerun()
        else:
            st.error("Title is required")

# Display problems
st.header("Problems")
problems = load_problems()

if not problems:
    st.info("No problems tracked yet.")
else:
    for i, p in enumerate(reversed(problems)):
        with st.expander(f"**{p['title']}** (Frequency: {p['frequency']}/10)"):
            if p['description']:
                st.write(p['description'])
            st.caption(f"Added: {p['created_at'][:10]}")
