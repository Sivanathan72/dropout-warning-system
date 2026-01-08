import requests, pandas as pd
url = 'https://archive.ics.uci.edu/static/public/697/data.csv'
df = pd.read_csv(url)
df.to_csv('data.csv', index=False)
print(f'✅ {df.shape} | Dropout:{df["Target"].value_counts()["Dropout"]} | Economic:Unemployment,Inflation,GDP')
