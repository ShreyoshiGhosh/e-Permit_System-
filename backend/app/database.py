import os
from supabase import create_client, Client
from dotenv import load_dotenv

load_dotenv() #tells python to look at the env file

URL: str = os.getenv("SUPABASE_URL")  #pulls the key from .env and saves this to url:str
KEY: str = os.getenv("SUPABASE_KEY") #pulls the key from .env and saves this to key:str

supabase: Client = create_client(URL,KEY) # create one instance of supabase client to use everywhere
