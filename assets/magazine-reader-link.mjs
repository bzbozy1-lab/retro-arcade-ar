/* Keep shared pages stable while using the single reader inside the magazine library. */
export function parseReaderLink(search){
 const args=new URLSearchParams(search);
 const id=args.get('id')||'';
 if(!/^[a-z0-9-]{1,110}$/.test(id))return null;
 const raw=args.get('page');
 const page=raw&&/^\d{1,7}$/.test(raw)&&Number(raw)>0?Number(raw):null;
 return {id,page};
}
export function libraryReaderHref({id,page}={}){
 const destination=parseReaderLink(new URLSearchParams({id:id??'',page:page??''}));
 if(!destination)return 'magazines.html';
 const params=new URLSearchParams({id:destination.id});
 if(destination.page!==null)params.set('page',String(destination.page));
 return 'magazines.html?'+params;
}
