from flask import Blueprint, request, jsonify
from app.services.n8n_service import N8NService

chat_bp = Blueprint('chat', __name__)

@chat_bp.route('/send', methods=['POST'])
def send_message():
    """Send message to n8n AI"""
    try:
        user_id = request.headers.get('X-User-ID')
        if not user_id:
            return jsonify({'error': 'Unauthorized'}), 401
        
        data = request.json
        message = data.get('message')
        
        if not message:
            return jsonify({'error': 'No message provided'}), 400
        
        # Send to n8n and get response
        result = N8NService.send_message(message, user_id, 'default')
        
        if 'error' in result:
            return jsonify({'error': result['error']}), 500
        
        response_text = result.get('output') or result.get('response', 'No response')
        
        return jsonify({'response': response_text}), 200
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500
