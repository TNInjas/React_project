import requests
from app.config import Config

class N8NService:
    @staticmethod
    def send_message(message: str, user_id: str, session_id: str):
        """Send message to n8n webhook"""
        
        try:
            print(f"Sending to n8n: {Config.N8N_WEBHOOK_URL}")
            print(f"Message: {message}, User: {user_id}, Session: {session_id}")
            
            response = requests.post(
                Config.N8N_WEBHOOK_URL,
                json={
                    'message': message,
                    'userId': user_id,           # Changed: camelCase
                    'sessionId': session_id,     # Changed: camelCase
                }
            )
            
            print(f"n8n Response Status: {response.status_code}")
            print(f"n8n Response: {response.text}")
            
            response.raise_for_status()
            return response.json()
        
        except requests.exceptions.Timeout:
            return {'error': 'n8n request timeout'}
        except requests.exceptions.ConnectionError:
            return {'error': 'Failed to connect to n8n'}
        except requests.exceptions.HTTPError as e:
            return {'error': f'n8n error: {str(e)}'}
        except Exception as e:
            return {'error': str(e)}
