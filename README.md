# postgres feature matrix

![alt text](image.png)

## start

```shell
git clone https://github.com/growdu/postgres_feature_matrix.git
cd postgres_feature_matrix
npm install
npm run start
```

## update feature data

```shell
cd script
uv venv
uv pip install requests beautifulsoup4
python scrape_feature_matrix.py
cp featureMatrix.json ../src/data/
```
