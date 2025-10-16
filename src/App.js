import React, { useState } from "react";

function App(){
  const [search, setSearch] = useState("");

  const articles = [
    {
      id:1,
      title:"Understanding grid-template and grid-auto",
      content:"CSS Grid Layout is powerful two-dimensional layouts. Grid template defines explicit tracks, while grid-auto handles implicit tracks."
    },

    {
      id:2,
      title:"Modern CSS Flexbox Techniques",
      content:"Flexbox is excellent for one-dimensional layout. Use flex-direction, justify-content and align-items for responsive designs."
    }
  ];

  const highlight = (text) => {
    if(!search){
      return text;
    }
    const parts = text.split(new RegExp(`(${search}), "gi"`));
    return parts.map((part, i) => 
      part.toLowerCase() === search.toLowerCase() ? (
        <mark key={i} style={{background:"#fef08a", padding:0}}>
          {part}
        </mark>
      ):(
        part
      )
    );
  };

  const results = search ? articles.filter((a) => 
    a.title.toLowerCase().includes(search.toLowerCase()) || a.content.toLowerCase().includes(search.toLowerCase()) 
  ):[];

  return (
    <div style={{maxWidth:"800px", margin:"0 auto", padding:"40px 20px", fontFamily:"system-ui",}}>
      <h1 style={{textAlign:"center", marginBottom:"30px"}}>Search</h1>
      <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search Articles..." 
      style={{width:"100%", padding:"12px", fontSize:"16px", border:"2px solid #000", borderRadius:"8px", marginBottom:"20px"}}/>

      {search && <p>{results.length} posts found.</p>}
      {search ? (
        results.map((a) => (
          <div key={a.id} style={{background:"white", padding:"20px", marginBottom:"15px", border:"1px solid #ddd", borderRadius:"8px"}}>
            <h2 style={{marginBottom:"10px", color:"000"}}>
              {highlight(a.title)}
            </h2>
            <p style={{color:"#555", lineHeight:"1.6"}}>
              {highlight(a.content)}
            </p>
          </div>
        ))
      ):(
        <p style={{textAlign:"center", color:"#999"}}>
          Start Typing To Search...
        </p>
      )}
    </div>
  );

}

export default App;