let charges = []
let current_charge = -1
let k = 9000000000/1000;

let camera_x = 0, camera_y = 0, camera_zoom = 1;

let balls = []
let ball_size = 1

function setup() {
    createCanvas(windowWidth, windowHeight);
    background(200)
}

function draw() {
    // background(200)
    translate(-camera_x, camera_y)
    scale(camera_zoom)
    let mouse_pos = mouse_to_world(mouseX, mouseY)
    if(current_charge != -1) {
        charges[current_charge].x = mouse_pos[0]
        charges[current_charge].y = mouse_pos[1]
    }


    fill(255)
    noStroke()
    for(const charge of charges) {
        circle(charge.x, charge.y, 10/camera_zoom)
    }

    fill(255, 0, 0)
    for(let ball of balls) {
        circle(ball.x, ball.y, ball_size/camera_zoom)
        let e = get_e(ball.x, ball.y)
        let e_len = sqrt(e[0]*e[0]+e[1]*e[1])
        if(e_len > ball_size/camera_zoom) {
            e[0] *= ball_size/camera_zoom/e_len
            e[1] *= ball_size/camera_zoom/e_len
        }
        ball.x += e[0]
        ball.y += e[1]
    }

    // let e = get_e(mouse_pos[0], mouse_pos[1])
    // console.log(e)
    // stroke(0)
    // strokeWeight(1/camera_zoom)
    // line(mouse_pos[0]-e[0]/2, mouse_pos[1]-e[1]/2, mouse_pos[0]+e[0]/2, mouse_pos[1]+e[1]/2)
    // circle(mouse_pos[0]+e[0]/2, mouse_pos[1]+e[1]/2, 10/camera_zoom)
}

function get_e(x, y) {
    let e = [0, 0]
    for(const charge of charges) {
        let dis = sqrt((charge.x-x)*(charge.x-x)+(charge.y-y)*(charge.y-y))
        e[0] += k*charge.q*(x-charge.x)/(dis*dis*dis)
        e[1] += k*charge.q*(y-charge.y)/(dis*dis*dis)
    }
    return e;
}

function create_charge(x, y) {
    //TODO add charge properties
    return {x, y, q: 1}
}

function mouse_to_world(x, y) {
    //TODO add actual transformation
    return [(x+camera_x)/camera_zoom, (y-camera_y)/camera_zoom]
}

function keyPressed() {
    if (key === 'p') {
        for(let charge of charges) {
            for(let i = 0;i < 2*PI;i+= 2*PI/64) {
                balls.push({x: charge.x+cos(i)/camera_zoom, y: charge.y+sin(i)/camera_zoom})
            }
        }
    }
}

function mousePressed() {
    let mouse_pos = mouse_to_world(mouseX, mouseY)
    console.log(mouseButton)
    if(mouseButton == "left")
        //TODO add move charge if clicked on charge
        charges.push(create_charge(mouse_pos[0], mouse_pos[1]))
    else if(mouseButton == "right") {
        balls.push({x: mouse_pos[0], y: mouse_pos[1]})
        test_ball_x = mouse_pos[0]
        test_ball_y = mouse_pos[1]
    }
}

function mouseReleased() {
    current_charge = -1
}

window.addEventListener('contextmenu', e => e.preventDefault());
