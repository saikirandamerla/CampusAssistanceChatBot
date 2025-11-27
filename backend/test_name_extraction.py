"""Quick test for name extraction from queries"""
import re

def extract_name_from_message(text):
    """Extract person name from the user message, handling departments and titles."""
    # Remove common query phrases
    t = re.sub(r"(tell me about|about|info on|information|details|who is|what is|profile of|show me)", "", text, flags=re.I)
    
    # Remove titles
    t = re.sub(r"\b(professor|prof|dr|doctor|mr|ms|mrs|madam|sir)\b\.?", "", t, flags=re.I)
    
    # Remove department references (CSE, ECE, EEE, MECH, etc.) and variations
    t = re.sub(r"\b(cse|ece|eee|mech|civil|it|mechanical|electrical|electronics|computer science|cs|ec)\b", "", t, flags=re.I)
    t = re.sub(r"\(.*?\)", "", t)  # Remove anything in parentheses like (cs), (cse)
    t = re.sub(r"\bof\b", "", t, flags=re.I)  # Remove "of" preposition
    
    # Remove common stop words
    t = re.sub(r"\b(the|is|at|in|for|on|from|about|department|dept)\b", "", t, flags=re.I)
    
    # Clean up extra spaces
    name = " ".join([w.strip() for w in t.split() if w.strip()])
    return name.strip()

# Test cases
test_queries = [
    "who is ramadevi of cse(cs)",
    "tell me about prof ramadevi",
    "Dr Ramadevi from CSE department",
    "who is ramadevi",
    "show me ramadevi profile",
    "info about Dr. Ramadevi G",
    "professor ramadevi cse",
]

print("=" * 60)
print("NAME EXTRACTION TEST")
print("=" * 60)

for query in test_queries:
    extracted = extract_name_from_message(query)
    print(f"\nQuery: {query}")
    print(f"Extracted Name: '{extracted}'")
    print(f"Length: {len(extracted)} chars")

print("\n" + "=" * 60)
