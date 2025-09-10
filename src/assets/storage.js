




export const saveAnswer = (questionIndex, answer) => {
  localStorage.setItem(`question-${questionIndex}`, answer);
};


export const getAnswer=(questionIndex)=>
{
    return localStorage.getItem(`question-${questionIndex}`);

};



export const saveScore=(score)=>
{
    localStorage.setItem("score",score);
}


export const getScore=()=>
{
    localStorage.getItem("score")
}

/*export const clearStorage=()=>
{
    localStorage.clear()
}*/