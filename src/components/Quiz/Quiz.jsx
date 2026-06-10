import React from 'react'
import "./Quiz.css"
import {data} from '../../assets/data';

const Quiz = () => {
    let [index, setIndex] = React.useState(0);
    let[question, setQuestion] = React.useState(data[index]);
    let[lock,setLock] = React.useState(false);
    let[score, setScore] = React.useState(0);
    let[result, setResult] = React.useState(false);

    let option1 = React.useRef(null);
    let option2 = React.useRef(null);
    let option3 = React.useRef(null);
    let option4 = React.useRef(null);

    let options_array = [option1, option2, option3, option4];

    const checkAnswer = (e,ans) => {
        if(lock===false){
          if(index === data.length-1){
            setResult(true);
            return 0;
          }
              if(question.answer === ans){
           e.target.classList.add("correct");
           setLock(true);
            setScore(prev => prev + 1);
        }else{
            e.target.classList.add("wrong");
                setLock(true);
                options_array[question.answer-1].current.classList.add("correct");
        }
        }
      
    };
    const next = () => {
        if(lock===true){
            setIndex(++index);
            setQuestion(data[index]);
            setLock(false);
            options_array.map((option) => {
                option.current.classList.remove("correct");
                option.current.classList.remove("wrong");
                return null;
        })
      }
    }
      const reset = () => {
        setIndex(0);
        setQuestion(data[0]);
        setScore(0);
        setLock(false);
        setResult(false);
      }


  return (
    <div className="container">
      <h1>Quiz App</h1>
      <hr/>
      {result?<></>:<>
      <h2>{index + 1}. {question.question}</h2>
      <ul>
        <li ref={option1} onClick={(e) => checkAnswer(e, question.option1)}>{question.option1}</li>
        <li ref={option2} onClick={(e) => checkAnswer(e, question.option2)}>{question.option2}</li>
        <li ref={option3} onClick={(e) => checkAnswer(e, question.option3)}>{question.option3}</li>
        <li ref={option4} onClick={(e) => checkAnswer(e, question.option4)}>{question.option4}</li>
      </ul>
      <button onClick={next}>Next</button>
      <div className="index">{index + 1} of {data.length} questions</div></>}

      {result?<>
      <h2>Your Scored: {score} out of {data.length}</h2>
      <button onClick={reset}>Reset</button> 
      </>:<></>}
    </div>
  )
}

export default Quiz
