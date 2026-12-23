export type shapeType = "rect" 
| "Ellipse" 
| "RegularPolygon" 
| "Star" 
|"Image" 
| "Line" 
| "Arrow";

export interface Shape {
  id : string;
  type : shapeType;
  name : string;
  x : number;
  y : number;
  width :number;
  height : number;
  fill : string;
  visible : boolean;
  locked : boolean;
  text? : string;
  rotation? : number;
  opacity? : number;
  shadow? : boolean;
  fontFamily? : string;
  letterSpacing? : number;
  align? : "left" | "center" | "right" | "justify";
  bold? : boolean;
  italic? : boolean;
  underline? : boolean;
  uppercase? : boolean;
  cornerRadius? : number;
}