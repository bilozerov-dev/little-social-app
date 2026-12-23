Parts:
1. Object storage (linked by media and ts4_resources tables)
2. PG table
3. API over db's
4. Frontend page that displays Lexio's sim

Flow:
User enters a oleksii/sim/Lexio
This page will make a api request to get oleksii user and Lexio sim

Household content_manifest_sha256 spec:
for each file, sorted by filename
    "${filename} ${file_sha256}\n"
    

