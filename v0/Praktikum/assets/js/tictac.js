for (let i = 1; i <= 100; i++) {
  let output = "";
  if (i % 3 === 0) output += "Tic";
  if (i % 5 === 0) output += "Tac";
  console.log(output || i);
}
