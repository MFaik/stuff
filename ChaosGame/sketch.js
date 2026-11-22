p5.disableFriendlyErrors = true;
const steps = 100;

document.getElementById('reset-btn').onclick = reset;

const ratio_e = document.getElementById('ratio');
const ratioVal_e = document.getElementById('ratio-val');
const vertices_e = document.getElementById('vertices');
ratio_e.oninput = () => (ratioVal_e.textContent = Number(ratio_e.value).toFixed(2));
document.getElementById('optimal-btn').onclick = () => {
  let vertex_cnt = vertices_e.value;
  switch(vertex_cnt%4) {
    case 0: ratio_e.value = 1/(1+tan(PI/vertex_cnt)); break;
    case 1:case 3: ratio_e.value = 1/(1+2*sin(PI/(2*vertex_cnt))); break;
    case 2: ratio_e.value = 1/(1+sin(PI/vertex_cnt)); break;
  }
  ratio_e.oninput();
}
ratio_e.oninput();

const holder_e = document.getElementById('sketch-holder');
function setup() {
  createCanvas(holder_e.clientWidth, holder_e.clientHeight).parent(holder_e);
  background(20, 20, 40);
  requestAnimationFrame(reset);
  fill(255);noStroke();frameRate(-1);
}

let vertices = [];
let current_point = {x: 0, y: 0};
let ratio = 0.5;
function reset() {
  vertices = [];
  let vertex_cnt = vertices_e.value;
  let current_vertex = {x: 0, y: -0.4};
  let degree_change = 2*PI/vertex_cnt;
  if(vertex_cnt%2 == 1) rotate(current_vertex, degree_change/2);
  for(let i = 0;i < vertex_cnt;i++) {
    vertices.push(current_vertex);
    current_vertex = rotate_point(current_vertex, degree_change);
  }
  
  current_point = {x: 0, y: 0};

  ratio = ratio_e.value;
  
  windowResized();
}

function windowResized() {
  resizeCanvas(holder_e.clientWidth, holder_e.clientHeight);
  background(20, 20, 40);
}

function draw() {
  for(let i = 0;i < steps;i++) {
    let vertex = vertices[floor(random(0, vertices.length))];
    current_point.x = current_point.x*(1-ratio)+vertex.x*ratio;
    current_point.y = current_point.y*(1-ratio)+vertex.y*ratio;
    if(width > height) {
      circle((current_point.x+0.5)*height+(width-height)/2, (current_point.y+0.5)*height, 2);
    } else {
      circle((current_point.x+0.5)*width, (current_point.y+0.5)*width+(height-width)/2, 2);
    }
  }
}

function rotate_point(point, degree) {
  return {x: point.x*cos(degree)-point.y*sin(degree), y: point.x*sin(degree)+point.y*cos(degree)};
}
