import React, { useState } from 'react'

const KeywordsInput = () => {
    const [text, setText] = useState('')
    const [keywordList, setKeywordList] = useState([])
console.log(keywordList)
    const handleKeyDown = (e) => {
        console.log(e.key)
        const key = e.key;
        if(key === 'Enter'){
            setKeywordList(prev => [...prev, text])
            setText('')
            return
        }
        if(key === 'Backspace' && text.length === 0 && keywordList.length >0){
         let keywords = [...keywordList]
         keywords.pop()
         setKeywordList(keywords)
         return
        }
    }
  return (
    <div className="bg-slate-50 dark:bg-slate-800 dark:border-slate-700 dark:text-neutral-100 border border-neutral-200 mt-2 outline-none  p-2 md:p-2.5 rounded-lg flex items-center justify-start gap-3 flex-wrap">
        {
            keywordList.map((keyword,i)=>  <span key={i} className="bg-blue-500 text-white px-2 rounded-lg py-0.5">
                    {keyword}
                  </span>)
        }
              
                
                  <input
                    type="text"
                    placeholder="key..."
                    className=" min-w-[100px] flex-1  outline-none bg-transparent"
                    value={text}
                    onChange={(e)=> setText(e.target.value)}
                    onKeyDown={handleKeyDown}
                  />
                </div>
  )
}

export default KeywordsInput
