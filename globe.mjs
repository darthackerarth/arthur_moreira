import { chromium } from "playwright";
import { geoPath, geoOrthographic } from "d3-geo";
import { feature } from "topojson-client";
import land from "world-atlas/land-110m.json" with { type: "json" };
import fs from "node:fs";
const browser = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  args: ["--no-sandbox"],
});
const p = await browser.newPage();
const data = await p.evaluate(
  (path) => {
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 1500;
    const c = canvas.getContext("2d"),
      shape = new Path2D(path);
    c.fill(shape);
    const mask = c.getImageData(0, 0, 600, 600).data;
    c.clearRect(0, 0, 1500, 1500);
    c.scale(2.5, 2.5);
    let seed = 5;
    const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    function circle(x, y, r, color) {
      c.beginPath();
      c.arc(x, y, r, 0, Math.PI * 2);
      c.fillStyle = color;
      c.fill();
    }
    let g = c.createRadialGradient(300, 300, 0, 300, 300, 300);
    [
      "#04102c",
      "#051941",
      "#063392",
      "#217bff",
      "#297cff30",
      "#005aff00",
    ].forEach((s, i) => g.addColorStop([0, 0.59, 0.745, 0.758, 0.8, 1][i], s));
    circle(300, 300, 300, g);
    for (let j = -110; j <= 110; j++) {
      let y = 227 * Math.sin((j * Math.PI) / 222),
        w = Math.sqrt(227 ** 2 - y * y);
      for (let i = -Math.floor(w * 0.53); i <= w * 0.53; i++) {
        let x = w * Math.sin((i * 1.85) / w),
          a = 300 + x,
          b = 300 + y;
        const on = mask[(Math.floor(b) * 600 + Math.floor(a)) * 4 + 3] > 80;
        c.globalAlpha = (on ? 0.42 : 0.08) + random() * (on ? 0.55 : 0.28);
        circle(
          a,
          b,
          on ? 1.12 : 0.64,
          on ? (random() < 0.35 ? "#83d7ff" : "#338aff") : "#479aff",
        );
      }
    }
    return canvas.toDataURL("image/webp", 0.95);
  },
  geoPath(geoOrthographic().rotate([35, -18]).scale(227).translate([300, 300]))(
    feature(land, land.objects.land),
  ),
);
fs.writeFileSync(
  "public/earth.webp",
  Buffer.from(data.split(",")[1], "base64"),
);
await browser.close();
