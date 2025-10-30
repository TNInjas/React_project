from supabase import create_client, Client
from app.config import Config

class SupabaseService:
    def __init__(self):
        self.client: Client = create_client(
            Config.SUPABASE_URL, 
            Config.SUPABASE_KEY
        )
    
    def create_session(self, user_id: str, title: str = "New Chat"):
        """Create a new chat session"""
        response = self.client.table('chat_sessions').insert({
            'user_id': user_id,
            'title': title
        }).execute()
        return response.data[0] if response.data else None
    
    def get_user_sessions(self, user_id: str):
        """Get all sessions for a user"""
        response = self.client.table('chat_sessions')\
            .select('*')\
            .eq('user_id', user_id)\
            .order('updated_at', desc=True)\
            .execute()
        return response.data
    
    def save_message(self, session_id: str, user_id: str, role: str, content: str):
        """Save a message to database"""
        response = self.client.table('messages').insert({
            'session_id': session_id,
            'user_id': user_id,
            'role': role,
            'content': content
        }).execute()
        return response.data[0] if response.data else None
    
    def get_session_messages(self, session_id: str):
        """Get all messages for a session"""
        response = self.client.table('messages')\
            .select('*')\
            .eq('session_id', session_id)\
            .order('created_at', desc=False)\
            .execute()
        return response.data
