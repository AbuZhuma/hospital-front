export class HistoryNode {
  public val: string;
  public prev: HistoryNode | null;

  constructor(val: string, prev: HistoryNode | null = null) {
    this.val = val;
    this.prev = prev;
  }
}

export const createHistoryNode = (val: string, prev: HistoryNode | null = null): HistoryNode => ({
  val,
  prev
});
