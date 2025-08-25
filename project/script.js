let  content = document.createElement("div");
let  parent = document.createElement("div");
let  content_numper = document.createElement("div");
let creatinput = document.createElement("input");
let i = 1;
parent.appendChild(creatinput);
while (i < 10) {
  let creat_botton = document.createElement("button");
  //   if(i < 9 )
	let nbercalule  = document.createTextNode(`${i}`);
  creat_botton.appendChild(nbercalule);
  content_numper.appendChild(creat_botton);
  i++;
}
let creat_botton = document.createElement("button");
let nbercalule  = document.createTextNode('+');
creat_botton.appendChild(nbercalule);
content_numper.appendChild(creat_botton);


parent.appendChild(content_numper);
content.className = "conetnt";
parent.className = "parent";
content_numper.className="prent_nper";
let text_in_parent = document.createTextNode("hello we are hear");
// parent.appendChild(text_in_parent);
content.appendChild(parent);

console.log(content);
document.body.appendChild(content);