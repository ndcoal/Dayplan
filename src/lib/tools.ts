export type ToolInfo = { slug:string; title:string; description:string; category:string; icon:string };
export const tools:ToolInfo[] = [
 {slug:"calculator",title:"Calculator",description:"Quick arithmetic for everyday numbers.",category:"Calculate",icon:"＋"},
 {slug:"percentage",title:"Percentage calculator",description:"Find percentages, increases and decreases.",category:"Calculate",icon:"％"},
 {slug:"age",title:"Age calculator",description:"Calculate your age from a birth date.",category:"Date & time",icon:"◷"},
 {slug:"date-difference",title:"Date difference",description:"Count the days between two dates.",category:"Date & time",icon:"▦"},
 {slug:"unit-converter",title:"Unit converter",description:"Convert common length, mass and temperature units.",category:"Convert",icon:"⇄"},
 {slug:"word-counter",title:"Word counter",description:"Count words, characters and reading time.",category:"Text",icon:"¶"},
 {slug:"focus-timer",title:"Focus timer",description:"Use a simple focus and break timer.",category:"Productivity",icon:"◴"},
 {slug:"tasks",title:"Task list",description:"Keep a simple checklist saved on this device.",category:"Productivity",icon:"✓"}
];