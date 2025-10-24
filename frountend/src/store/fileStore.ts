import create from 'zustand';


type FileItem ={
    id: number;
    name: string;
    type:'file'|'folder';
    parentId?: number |null;
    content?: string |null;

};
type state= {
    items: FileItem[];
    setItems:(items:FileItem[]) => void;
    addItems:(items:FileItem[]) => void;
    updateItems:(items:FileItem[]) => void;
    removeItems:(id:number[]) => void;

}


export const useFileStore = create<State>((set)=>({
    items:[],
    setItems: (items) => set ({items}),
    addItems: (items) => set((s)=>({items:[..s.items,Item]})),

}))