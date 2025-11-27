"""Test intent detection for person queries"""
import re

def detect_person_query(user_message):
    """Check if message is asking about a person"""
    person_query_patterns = [
        r'\bwho\s+is\b',
        r'\btell\s+me\s+about\b',
        r'\binfo\s+about\b',
        r'\bprofile\s+of\b',
        r'\bdetails\s+of\b'
    ]
    has_person_query = any(re.search(pattern, user_message, re.I) for pattern in person_query_patterns)
    
    has_title = re.search(r'\b(prof|professor|dr|doctor|mr|ms|mrs|madam|sir)\b', user_message, re.I)
    has_department = re.search(r'\b(cse|ece|eee|mech|civil|it|cs|ec|department|dept)\b', user_message, re.I)
    
    if has_person_query or (has_title and has_department):
        return True, 0.85
    return False, 0.0

# Test cases
test_queries = [
    "who is ramadevi of cse(cs)",
    "tell me about prof ramadevi",
    "Dr Ramadevi from CSE department",
    "who is ramadevi",
    "show me all staff",
    "faculty info",
    "admission process"
]

print("=" * 70)
print("INTENT DETECTION TEST")
print("=" * 70)

for query in test_queries:
    is_person, confidence = detect_person_query(query)
    print(f"\nQuery: {query}")
    print(f"Is Person Query: {is_person}")
    print(f"Confidence: {confidence}")
    print(f"Intent: {'faculty' if is_person else 'other'}")

print("\n" + "=" * 70)
