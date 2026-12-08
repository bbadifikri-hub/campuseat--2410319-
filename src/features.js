export const MAX_RECENT = 5

export function addToRecent(list,entry,max = MAX_RECENT){
    return [entry,...list.filter((i) => i.id !== entry.id)].slice(0,max)
}