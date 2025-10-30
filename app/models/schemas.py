"""
Data validation schemas using Python dictionaries
These define the structure of incoming requests
"""

# Message schema - validates message data
MESSAGE_SCHEMA = {
    'message': str,           # User's chat message
    'session_id': str,        # Chat session ID
}

# Session schema - validates session creation
SESSION_SCHEMA = {
    'title': str,            # Chat session title
}

# Auth schemas
SIGNUP_SCHEMA = {
    'email': str,
    'password': str,
    'name': str,
}

LOGIN_SCHEMA = {
    'email': str,
    'password': str,
}

# Validate request data
def validate_message_data(data):
    """Validate message request"""
    required_fields = ['message', 'session_id']
    if not data:
        return False, 'No data provided'
    
    for field in required_fields:
        if field not in data or not data[field]:
            return False, f'Missing required field: {field}'
    
    return True, 'Valid'

def validate_session_data(data):
    """Validate session creation request"""
    if not data or 'title' not in data:
        return False, 'Missing title'
    
    return True, 'Valid'

def validate_auth_data(data, auth_type):
    """Validate authentication request"""
    if auth_type == 'signup':
        required = ['email', 'password', 'name']
    else:  # login
        required = ['email', 'password']
    
    if not data:
        return False, 'No data provided'
    
    for field in required:
        if field not in data or not data[field]:
            return False, f'Missing required field: {field}'
    
    return True, 'Valid'
