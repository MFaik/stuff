p5.disableFriendlyErrors = true;

let vertices = [];
let current_point = {x: 0, y: 0};
let last_vertex = -1;
let ratio = 0.5;
let circle_radius = 2;
let steps = 100;
let enable_limited_jump = false;
let enable_mirror_jump = true;
let min_jump = -3, max_jump = 3;
let enable_mid_points = false;
let enable_middle_point = false;

const holder_e = document.getElementById('sketch-holder');

document.getElementById('reset-btn').onclick = reset;
const ratio_e = document.getElementById('ratio');
ratio_e.oninput = (el=undefined) => {
  if(el)reset();
  return ratioVal_e.textContent = Number(ratio_e.value).toFixed(3);
}
const ratioVal_e = document.getElementById('ratio-val');
const vertices_e = document.getElementById('vertices');
vertices_e.oninput = () => {
  if(vertices_e.value > 0)reset();
}
const middle_point_e = document.getElementById('middle-point-cb');
(middle_point_e.onchange = (el) => { enable_middle_point = middle_point_e.checked; if(el)reset(); })();
const mid_points_e = document.getElementById('mid-points-cb');
(mid_points_e.onchange = (el) => { enable_mid_points = mid_points_e.checked; if(el)reset(); })();
const limited_jump_e = document.getElementById('limited-jump-cb');
(limited_jump_e.onchange = (el) => { enable_limited_jump = limited_jump_e.checked; if(el)reset(); })();
const min_jump_e = document.getElementById('min-jump');
(min_jump_e.oninput = (el) => { min_jump = Number(min_jump_e.value); if(enable_limited_jump&&el) reset(); })();
const max_jump_e = document.getElementById('max-jump');
(max_jump_e.oninput = (el) => { max_jump = Number(max_jump_e.value); if(enable_limited_jump&&el) reset(); })();
const mirror_jump_e = document.getElementById('mirror-jump-cb');
(mirror_jump_e.onchange = (el) => { enable_mirror_jump = mirror_jump_e.checked; if(el)reset(); })();
const high_res_e = document.getElementById('high-res-cb');
(high_res_e.onchange = (el) => {
  circle_radius = high_res_e.checked ? 0.5 : 2;
  steps = high_res_e.checked ? 4000 : 100;
  if(el)reset();
})();
document.getElementById('optimal-btn').onclick = function() {
  if(enable_mid_points || enable_middle_point || enable_limited_jump) {
    this.textContent = ":)";
    return;
  }
  this.textContent = "optimal";
  let vertex_cnt = vertices_e.value;
  switch(vertex_cnt%4) {
    case 0: ratio_e.value = 1/(1+tan(PI/vertex_cnt)); break;
    case 1:case 3: ratio_e.value = 1/(1+2*sin(PI/(2*vertex_cnt))); break;
    case 2: ratio_e.value = 1/(1+sin(PI/vertex_cnt)); break;
  }
  ratio_e.oninput();
  reset();
}
ratio_e.oninput();

function setup() {
  createCanvas(holder_e.clientWidth, holder_e.clientHeight).parent(holder_e);
  background(20, 20, 40);
  requestAnimationFrame(reset);
  fill(255);noStroke();
}

let reset_frame = true;
function reset() {
  vertices = [];
  if(enable_middle_point)
    vertices.push({x: 0, y: 0});
  let vertex_cnt = vertices_e.value;
  if(!(vertex_cnt > 0)) vertex_cnt = 3;
  let current_vertex = {x: 0, y: -0.4};
  let degree_change = 2*PI/vertex_cnt;
  if(vertex_cnt%2 == 0) current_vertex = rotate_point(current_vertex, degree_change/2);
  for(let i = 0;i < vertex_cnt;i++) {
    vertices.push(current_vertex);
    current_vertex = rotate_point(current_vertex, degree_change);
    if(enable_mid_points)
      vertices.push({x: (current_vertex.x+vertices.at(-1).x)/2, y: (current_vertex.y+vertices.at(-1).y)/2});
  }
  last_vertex = floor(random(0, vertices.length));
  
  current_point = {x: 0, y: 0};
  reset_frame = true;

  ratio = ratio_e.value;
  
  windowResized(false);
}

function windowResized(is_natural) {
  const newW = holder_e.clientWidth;
  const newH = holder_e.clientHeight;

  if (is_natural && newW === width && newH === height) return;

  resizeCanvas(newW, newH);
  background(20, 20, 40);
}

function draw() {
  for(let i = 0;i < steps;i++) {
    let jump = floor(random(min_jump, max_jump+1))
    if(enable_mirror_jump)jump *= (floor(random(0,2))*2-1);
    let vi = enable_limited_jump ?
	      (((last_vertex + jump) % vertices.length) + vertices.length) % vertices.length :
	      floor(random(0, vertices.length));

    last_vertex = vi;
    current_point.x = current_point.x*(1-ratio)+vertices[vi].x*ratio;
    current_point.y = current_point.y*(1-ratio)+vertices[vi].y*ratio;
    if(reset_frame)continue;
    if(width > height) {
      circle((current_point.x+0.5)*height+(width-height)/2, (current_point.y+0.5)*height,                 circle_radius);
    } else {
      circle((current_point.x+0.5)*width,                   (current_point.y+0.5)*width+(height-width)/2, circle_radius);
    }
  }
  reset_frame = false;
}

function rotate_point(point, degree) {
  return {x: point.x*cos(degree)-point.y*sin(degree), y: point.x*sin(degree)+point.y*cos(degree)};
}

