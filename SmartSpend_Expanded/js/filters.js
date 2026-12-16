// Filters module
for(const id of ['month','search','filter','sort'])$(id).addEventListener(id==='search'?'input':'change',render);
