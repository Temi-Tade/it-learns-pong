class Element {
    constructor(x, y, fill) {
        this.x = x;
        this.y = y;
        this.fill = fill;
    }
    
    renderRect(ctx, w, h) {
        ctx.beginPath();
        ctx.fillStyle = this.fill;
        ctx.fillRect(this.x, this.y, w, h);
        ctx.closePath();
    }
    
    renderArc(ctx, rad) {
        ctx.beginPath();
        ctx.fillStyle = this.fill;
        ctx.arc(this.x, this.y, rad, 0, 2 * Math.PI);
        ctx.fill();
        ctx.closePath();
    }
}

export { Element }