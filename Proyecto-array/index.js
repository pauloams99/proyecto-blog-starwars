let pronoun = ['the', 'our', 'They', 'That'];
let adj = ['great', 'big', 'happy', 'nice'];
let noun = ['jogger', 'racoon', 'tiger', 'cat'];


for (let a = 0; a < pronoun.length; a++) {
    let pronombre = pronoun[a];

for (let b = 0; b < adj.length; b++) {
    let adjetivo = adj[b];

for (let c = 0; c < noun.length; c++) {
  let sustantivo = noun[c];

  let MyDomain = ["www."+pronombre+adjetivo+sustantivo+".com"];
console.log(MyDomain);
}}}