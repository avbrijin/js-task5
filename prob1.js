




for (let row = 1; row <=5; row++) {
    let str = "";
    for (let col = 1; col<=5; col++) {
        
        if (row === 1|| row === 5 || col === 1 ||  row === col || col===5 ||row===4&&col===2 || row===2&&col===4) {
            str += "*  ";
        } else {
            str += "   "; // space
        }
    }
    console.log(str);
}
