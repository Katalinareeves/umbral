const params=new URLSearchParams(location.search);
export const debug=params.has('debug')||params.has('bench');
export const resolution=[480,640,960].includes(Number(params.get('res')))?Number(params.get('res')):null;
