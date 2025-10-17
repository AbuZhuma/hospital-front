type OneText = string;
type OneImg = string;
type Table = string[][];

export interface IOneContent {
  name: string;
  content: OneText | OneImg | Table;
}

export interface IInfoBlock {
  content: IOneContent[];
}
