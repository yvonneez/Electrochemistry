
const topics = [
  {
      title: "Electricity & Chemistry",
      summary: "Electrochemistry studies how electricity interacts with chemical substances.Metallic conductors conduct electricity using electrons, while electrolytic conductors use ions.Electrolytes conduct only when molten or in solution because the ions are free to move.During electrolysis, cations move to the negative cathode, and anions move to the positive anode.Electrolysis decomposes ionic substances into simpler components. Understanding these principles isimportant for industrial extraction of metals, electroplating, and the decomposition of ionic compounds." ,
              
    questions:[
      {q:"Which particles carry electric current?", opts:["Electrons","Ions","Neutrons"], ans:1},
      {q:"Cathode is where:", opts:["Oxidation","Reduction","Nothing"], ans:1},
      {q:"Anions move to:", opts:["Cathode","Anode","Electrolyte"], ans:1},
      {q:"Electrolysis converts:", opts:["Chem→Elec","Elec→Chem","Mech→Heat"], ans:1},
      {q:"Positive ions are:", opts:["Neutrons","Anions","Cations"], ans:2}
    ]
  },
   {
    title:"Electrolysis of Lead(II) Bromide",
    summary:"Lead(II) bromide is an ionic compound that cannot conduct electricity when solid because the ions are fixed in a lattice. When molten, ions become mobile and electrolysis can occur. Pb²⁺ ions migrate to the cathode and are reduced to lead metal, while Br⁻ ions migrate to the anode and are oxidised to form bromine gas. This demonstrates how molten ionic compounds decompose into their elements.",
    questions: [
      {q:"PbBr₂ conducts electricity when:", opts:["Solid","Molten","Cold"], ans:1},
      {q:"Product at cathode in molten PbBr₂:", opts:["Lead","Bromine","Oxygen"], ans:0},
      {q:"Which ions go to the anode?", opts:["Pb²⁺","Br⁻","H⁺"], ans:1},
      {q:"Anode reaction type is:", opts:["Reduction","Oxidation","Substitution"], ans:1},
      {q:"Bromine appears as:", opts:["Brown gas","Colourless liquid","White solid"], ans:0}
    ]
  },
   {
    title:"Electrolysis of Aluminium Oxide",
    summary:"Aluminium is extracted from alumina using the Hall-Héroult process. Alumina has a very high melting point, so it is dissolved in molten cryolite to lower energy costs. During electrolysis, Al³⁺ ions are reduced at the cathode to aluminium, and O²⁻ ions are oxidised at the carbon anode to form oxygen gas. The oxygen reacts with the carbon anode to form carbon dioxide, so the anode gradually wears away and must be replaced.",
    questions: [
      {q:"Cryolite is used to:", opts:["Raise melting point","Lower melting point","Increase mass"], ans:1},
      {q:"Cathode product is:", opts:["Aluminium","Oxygen","CO₂"], ans:0},
      {q:"Carbon anodes wear out because:", opts:["They melt","They react with oxygen","They dissolve"], ans:1},
      {q:"Ions discharged at anode carry:", opts:["Positive charge","Negative charge","No charge"], ans:1},
      {q:"Hall-Héroult process extracts:", opts:["Iron","Aluminium","Sodium"], ans:1}
    ]
  },
   {
    title:"Electrolysis of Aqueous Solutions",
    summary:"Aqueous solutions contain ions from the solute plus hydrogen ions and hydroxide ions from the water. Multiple ions compete for discharge. At the cathode, hydrogen is produced unless the metal ion is less reactive than hydrogen. At the anode, halide ions are discharged when concentrated; otherwise oxygen is produced from OH⁻ ions. Products depend on ion reactivity, concentration, and electrode type.",
    questions: [
      {q:"Aqueous solutions contain ions from solute and:", opts:["Air","Water","Electrodes"], ans:1},
      {q:"Hydrogen forms at cathode when metal is:", opts:["More reactive than H","Less reactive than H","A noble gas"], ans:1},
      {q:"Oxygen forms at anode when:", opts:["Halides absent","Halides concentrated","Using metal electrodes"], ans:0},
      {q:"Always present ions are:", opts:["SO₄²⁻","H⁺ and OH⁻","CO₃²⁻"], ans:1},
      {q:"Discharge depends mainly on:", opts:["Reactivity series","Solubility","Colour"], ans:0}
    ]
  },
  {
    title:"Electrolysis of copper (II) Sulphate",
    summary:"Copper(II) sulphate solution contains Cu²⁺, SO₄²⁻, H⁺, and OH⁻ ions. Using inert electrodes, copper is deposited at the cathode and oxygen gas is produced at the anode. Using copper electrodes turns the process into purification: the impure anode dissolves to release Cu²⁺ ions, which deposit as pure copper on the cathode. Insoluble impurities fall as anode sludge.",
    questions: [
      {q:"Cathode product with inert electrodes:", opts:["Oxygen","Copper","Hydrogen"], ans:1},
      {q:"Using copper electrodes performs:", opts:["Electroplating","Purification","Oxidising water"], ans:1},
      {q:"Ion unchanged in solution:", opts:["SO₄²⁻","Cu²⁺","H⁺"], ans:0},
      {q:"Anode sludge is:", opts:["Pure copper","Insoluble impurities","Water"], ans:1},
      {q:"CuSO₄ solution is:", opts:["Blue","Green","Yellow"], ans:0}
    ]
  },
  {
    title:"Fuel Cells",
    summary:"Fuel cells convert chemical energy directly into electrical energy through redox reactions. The hydrogen fuel cell reacts hydrogen with oxygen to produce water, heat, and electricity. They operate continuously as long as fuel is supplied. Fuel cells are efficient and environmentally friendly, but they require expensive catalysts and hydrogen storage can be difficult.",
    questions: [
  {q:"Hydrogen fuel cells produce:", opts:["CO₂","Water + electricity","Methane"], ans:1},
  {q:"Fuel cells convert:", opts:["Chemical → Electrical","Heat → Chemical","Electrical → Chemical"], ans:0},
  {q:"Fuel cells run as long as:", opts:["Electrolyte is heated","Fuel supplied","Electrodes cooled"], ans:1},
  {q:"A disadvantage is:", opts:["Smoke emission","Expensive catalysts","No heat"], ans:1},
  {q:"They are clean because they produce:", opts:["Only water","CO₂","Methane"], ans:0}
]
  },
  {
    title:"Electroplating",
    summary:"Electroplating coats one metal with another through electrolysis. The object to be plated is the cathode, while the anode is made of the plating metal. The electrolyte contains ions of the plating metal. During electrolysis, metal ions are reduced and deposited onto the object. Electroplating is used to improve appearance, prevent corrosion, and add protective coatings.",
    questions: [
  {q:"Object to be coated is the:", opts:["Anode","Cathode","Electrolyte"], ans:1},
  {q:"Anode is made of:", opts:["Carbon","Plating metal","Plastic"], ans:1},
  {q:"Electroplating works by:", opts:["Oxidation","Reduction","Evaporation"], ans:1},
  {q:"Main purpose is:", opts:["Raise melting point","Improve appearance or prevent corrosion","Increase mass"], ans:1},
  {q:"Electrolyte must contain:", opts:["Water only","Ions of plating metal","Impurities"], ans:1}
]
  }
];

function App(){
  const [page,setPage]=React.useState("home");
  const [current,setCurrent]=React.useState(null);
  const [answers,setAnswers]=React.useState({});
  const [submitted,setSubmitted]=React.useState(false);

  function startTopic(i){
    setCurrent(i);
    setAnswers({});
    setSubmitted(false);
    setPage("topic");
  }

  function handleSelect(qi,oi){
    setAnswers({...answers,[qi]:oi});
  }

  function score(){
    let s=0;
    topics[current].questions.forEach((q,i)=>{
      if(answers[i]===q.ans) s++;
    });
    return s;
  }

  function TopicMenu(){
    return React.createElement("div",{className:"navbar"},
      topics.map((t,i)=>
        React.createElement("button",{key:i,onClick:()=>startTopic(i)}, t.title)
      ),
      React.createElement("button",{onClick:()=>setPage("home")},"Home")
    );
  }

  if(page==="home"){
    return React.createElement("div",{className:"container"},
      React.createElement("h1",null,"Revise with me- Chemistry (Electrochemistry)"),
      React.createElement("div",{className:"card"},
        topics.map((t,i)=>
          React.createElement("button",{key:i,onClick:()=>startTopic(i)}, t.title)
        )
      )
    );
  }

  const topic = topics[current];

  return React.createElement("div",{className:"container"},
    React.createElement(TopicMenu),
    React.createElement("h2",null,topic.title),
    React.createElement("p",null,topic.summary),

    topic.questions.map((item,qi)=>
      React.createElement("div",{key:qi,className:"card"},
        React.createElement("p",null,(qi+1)+". "+item.q),
        item.opts.map((o,oi)=>
          React.createElement("label",{key:oi},
            React.createElement("input",{
              type:"radio",
              name:"q"+qi,
              checked:answers[qi]===oi,
              onChange:()=>handleSelect(qi,oi)
            }),
            " "+o
          )
        ),
        submitted &&
          React.createElement("p", {className: (answers[qi]===item.ans ? "correct":"wrong")},
            answers[qi]===item.ans ? "Correct ✔" : "Wrong ✘ — Correct answer: "+item.opts[item.ans]
          )
      )
    ),

    !submitted && React.createElement("button",{onClick:()=>setSubmitted(true)},"Submit Answers"),

    submitted && React.createElement("h3",null,"Your Score: "+score()+"/"+topic.questions.length),

    submitted && React.createElement("button",{onClick:()=>startTopic(current)},"Retry Topic")
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(React.createElement(App));
