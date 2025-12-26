const section=[
    {title:"Article 14",about:"Equality before the law"},
{title:"Article 17",about:"Abolition of untouchability"},
   { title:"Article 32",about:"Right to constitutional remedies"},
    {title:"Article 51A",about:"Fundamental duties"},
   { title:"Article 76",about:"Attorney General of India"},
    {title:"Article 124",about:"Establishment  of  the  supreme  court"},
   { title:"Article 280",about:"Finance Commission"},
    {title:"Article 368",about:"Procedure for constitutional amendement",
}];
const container=document.getElementById("SectionContainer");
const input=document.getElementById("searchbox");
//console.log(searchbox);
function displaySections(list){
    container.innerHTML="";
list.forEach(sec=>{
    const div=document.createElement("div");
    div.className="card";
    div.innerHTML=`
    <h3>${sec.title}</h3>
    <p>${sec.about}</p>
    `;
    container.appendChild(div);
});
}
input.oninput = () => {
  const keyword = input.value.toLowerCase();
  const filtered = section.filter(sec =>
    sec.title.toLowerCase().includes(keyword)||
    sec.about.toLowerCase().includes(keyword)
  );
  displaySections(filtered);
};
displaySections(section);