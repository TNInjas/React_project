from flask import Blueprint, request, jsonify
from app.services.supabase_service import SupabaseService

auth_bp = Blueprint('auth', __name__)
supabase_service = SupabaseService()

@auth_bp.route('/signup', methods=['POST'])
def signup():
    """User signup"""
    data = request.json
    email = data.get('email')
    password = data.get('password')
    
    try:
        response = supabase_service.client.auth.sign_up({
            'email': email,
            'password': password
        })
        return jsonify({'message': 'Signup successful'}), 201
    except Exception as e:
        return jsonify({'error': str(e)}), 400

@auth_bp.route('/login', methods=['POST'])
def login():
    """User login"""
    data = request.json
    email = data.get('email')
    password = data.get('password')
    
    try:
        response = supabase_service.client.auth.sign_in_with_password({
            'email': email,
            'password': password
        })
        return jsonify({'message': 'Login successful'})
    except Exception as e:
        return jsonify({'error': str(e)}), 401
