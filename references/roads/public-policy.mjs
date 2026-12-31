// Only known, explicitly recorded reusable Creative Commons grants may be published.
export function publishable(row) {
 return Boolean(row.credit && row.source && row.licenses?.some(({name,url}) => {
  const match=/^CC (BY(?:-SA)?) ([234]\.0)$/.exec(name)
  let link
  try { link=new URL(url) } catch { return false }
  if(!['https:','http:'].includes(link.protocol)||link.hostname!=='creativecommons.org')return false
  const path=link.pathname.replace(/\/deed\.[a-z-]+$/i,'').replace(/\/$/,'')
  if(match)return path==='/licenses/'+match[1].toLowerCase()+'/'+match[2]
  return name==='CC0' && path==='/publicdomain/zero/1.0'
 }))
}
