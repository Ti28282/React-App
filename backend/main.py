from fastapi import FastAPI
import uvicorn
import random
from fastapi.middleware.cors import CORSMiddleware


origins = ["*"] 

app = FastAPI(title="Service Statistic")
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

SITES = [
    "youtube.com",
    "github.com",
    "stackoverflow.com",
    "google.com",
    "twitter.com",
    "instagram.com",
    "reddit.com",
    "amazon.com",
    "wikipedia.org",
    "netflix.com",
    "spotify.com",
    "linkedin.com",
    "twitch.tv",
    "discord.com",
    "notion.so"
]

class RandomUniquePicker:
    def __init__(self, items):
        self.items = list(set(items))
        random.shuffle(self.items)
    
    def pop(self):
        return self.items.pop() if self.items else None

RANOM_COLOR  = "#{:06x}".format(random.randint(0, 0xFFFFFF))
color_lists = ['#ef4444','#10b981','#6366f1', '#f97316']

@app.get("/statistic")
def send_statistic():

    count = random.randint(2, 4)
    
   
    count = min(count, len(SITES))
    
    picker = RandomUniquePicker(SITES)
    list_statistic = []
    picker_color = RandomUniquePicker(color_lists)
    for _ in range(count):
        site = picker.pop()
        if site is None:
            break
        list_statistic.append({
            'site': site,
            'visits': random.randint(30, 500),
            'color': picker_color.pop()
        })
    
    return list_statistic

if __name__ == "__main__":
    uvicorn.run(app,host = "127.0.0.1",port = 1324)