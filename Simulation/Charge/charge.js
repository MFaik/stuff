let tick_per_tick = 10;
let target_fps = 60;
let adjustment_timer = 0;

let charges = []
let current_charge = -1
let k = 9000000;

let balls = []
let ball_size = 1

let tutorial = true;

function setup() {
    createCanvas(windowWidth, windowHeight);
    background(200)
    frameRate(-1)
    noStroke()
    textSize(20);
}

function draw() {
    let fps = 1000/deltaTime;
    adjustment_timer += deltaTime;
    if(adjustment_timer > 250) {
        adjustment_timer = 0;
        if (fps <= target_fps * 0.8) tick_per_tick = max(1, tick_per_tick - 1);
        else if (fps > target_fps) tick_per_tick++;
    }
    for(let i = 0;i < tick_per_tick;i++) {
        draw_tick();
        draw_draw();
    }
    if(tutorial) {
        fill(0);
        text("Left click for positive point particle", 10, 20);
        text("Right click for negative point particle", 10, 40);
        text("Press p to draw electromagnetic field lines", 10, 60);
        text("Press c to clear electromagnetic field lines", 10, 80);
    }
}

function draw_draw() {
    for(const charge of charges) {
        if(charge.q > 0) {
            fill(255, 100, 100);
        } else {
            fill(100, 100, 255);
        }
        circle(charge.x, charge.y, 10);
    }
    for(let ball of balls) {
        if(ball.q > 0) {
            fill(0, 0, 255);
        } else {
            fill(255, 0, 0);
        }
        circle(ball.x, ball.y, ball_size)
    }
}
function draw_tick() {
    let remove_cnt = 0;
    for(let i = 0;i < balls.length-remove_cnt;i++) {
        let e = get_e(balls[i].x, balls[i].y);
        if(e[0]*e[0] + e[1]*e[1] <= 0.01) {
            balls[i] = balls[balls.length-remove_cnt-1];
            i--;
            remove_cnt++;
            continue;
        }
        if(balls[i].q > 0) {
            e[0] = -e[0];
            e[1] = -e[1];
        }
        let e_len = sqrt(e[0]*e[0]+e[1]*e[1])
        if(e_len > ball_size) {
            e[0] *= ball_size/e_len
            e[1] *= ball_size/e_len
        }
        balls[i].x += e[0]
        balls[i].y += e[1]
    }
    balls.length -= remove_cnt;
}

function get_e(x, y) {
    let e = [0, 0]
    for(const charge of charges) {
        let dis = sqrt((charge.x-x)*(charge.x-x)+(charge.y-y)*(charge.y-y))
        if(dis < 0.5) return [0, 0];
        e[0] += k*charge.q*(x-charge.x)/(dis*dis*dis)
        e[1] += k*charge.q*(y-charge.y)/(dis*dis*dis)
    }
    return e;
}

function create_charge(x, y, q) {
    return {x, y, q}
}

function keyPressed() {
    if (key === 'p') {
        if(tutorial) {
            background(200);
            tutorial = false;
        }
        tick_per_tick = min(tick_per_tick, 10);
        for(let charge of charges) {
            for(let i = 0;i < 2*PI;i+= 2*PI/64) {
                balls.push({x: charge.x+cos(i), y: charge.y+sin(i), q: -charge.q})
            }
        }
    } else if (key == 'c') {
        background(200);
        balls = [];
    }
}

function mousePressed() {
    if(mouseButton == "left")
        charges.push(create_charge(mouseX, mouseY, 1))
    else if(mouseButton == "right") {
        charges.push(create_charge(mouseX, mouseY, -1))
    }
}
window.addEventListener('contextmenu', e => e.preventDefault());
