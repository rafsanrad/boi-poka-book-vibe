const getStoredBook=()=>{
    const storedBookSTR=localStorage.getItem("readList")
    if(storedBookSTR){
        const storedBookData=JSON.parse(storedBookSTR)
        return storedBookData
    }
    else{
        return [];
    }
}
const addToStoredDb=id=>{
    const storedBookData=getStoredBook()
    if(storedBookData.includes(id)){
        alert("ID already exists")
    }
    else{
        storedBookData.push(id);
        //console.log(storedBookData)
        const data=JSON.stringify(storedBookData);
        localStorage.setItem("readList",data)
    }

}
export {addToStoredDb,getStoredBook}