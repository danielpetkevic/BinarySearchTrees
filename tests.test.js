import { Node, Tree } from "./bst.js";

test("Node creation", () => {
  const node = Node(5);
  expect(node.getValue()).toBe(5);
});

test("Node left and right", () => {
  const node = Node(5);
  const leftNode = Node(3);
  const rightNode = Node(7);
  node.setLeft(leftNode);
  node.setRight(rightNode);
  expect(node.getLeft().getValue()).toBe(3);
  expect(node.getRight().getValue()).toBe(7);
});

test("BuildTree method", () => {
  const array = [1, 2, 3, 4, 5, 6, 7];
  const tree = Tree(array);
  expect(tree.getRoot().getValue()).toBe(4);
  expect(tree.getRoot().getLeft().getValue()).toBe(2);
  expect(tree.getRoot().getRight().getValue()).toBe(6);
});

test("BuildTree with duplicates", () => {
  const array = [1, 2, 2, 3, 4, 5, 5, 6, 7];
  const tree = Tree(array);
  expect(tree.getRoot().getValue()).toBe(4);
  expect(tree.getRoot().getLeft().getValue()).toBe(2);
  expect(tree.getRoot().getRight().getValue()).toBe(6);
});

test("Includes method", () => {
  const array = [1, 2, 3, 4, 5, 6, 7];
  const tree = Tree(array);
  expect(tree.includes(3)).toBe(true);
  expect(tree.includes(8)).toBe(false);
});

test("Insert method", () => {
  const array = [1, 2, 3, 4, 5, 6, 7];
  const tree = Tree(array);
  tree.insert(tree.getRoot(), 8);
  expect(tree.includes(8)).toBe(true);
});

test("Insert duplicate value", () => {
  const array = [1, 2, 3, 4, 5, 6, 7];
  const tree = Tree(array);
  tree.insert(tree.getRoot(), 3);
  expect(tree.includes(3)).toBe(true);
});

test("delete method", () => {
  const array = [1, 2, 3, 4, 5, 6, 7];
  const tree = Tree(array);
  tree.deleteItem(tree.getRoot(), 3);
  expect(tree.includes(3)).toBe(false);
});
describe("forEach methods", () => {
  test("levelOrderForEach method", () => {
    const array = [1, 2, 3, 4, 5, 6, 7];
    const tree = Tree(array);
    const result = [];
    tree.levelOrderForEach((value) => result.push(value));
    expect(result).toEqual([4, 2, 6, 1, 3, 5, 7]);
  });
  test("inOrderForEach method", () => {
    const array = [1, 2, 3, 4, 5, 6, 7];
    const tree = Tree(array);
    const result = [];
    tree.inOrderForEach((value) => result.push(value));
    expect(result).toEqual([1, 2, 3, 4, 5, 6, 7]);
  });
  test("preOrderForEach method", () => {
    const array = [1, 2, 3, 4, 5, 6, 7];
    const tree = Tree(array);
    const result = [];
    tree.preOrderForEach((value) => result.push(value));
    expect(result).toEqual([4, 2, 1, 3, 6, 5, 7]);
  });
  test("postOrderForEach method", () => {
    const array = [1, 2, 3, 4, 5, 6, 7];
    const tree = Tree(array);
    const result = [];
    tree.postOrderForEach((value) => result.push(value));
    expect(result).toEqual([1, 3, 2, 5, 7, 6, 4]);
  });
});

describe("No Callback Tests", () => {
  test("levelOrderForEach with no callback", () => {
    const array = [1, 2, 3, 4, 5, 6, 7];
    const tree = Tree(array);
    expect(() => tree.levelOrderForEach()).toThrow("Callback is required");
  });
  test("inOrderForEach with no callback", () => {
    const array = [1, 2, 3, 4, 5, 6, 7];
    const tree = Tree(array);
    expect(() => tree.inOrderForEach()).toThrow("Callback is required");
  });
  test("preOrderForEach with no callback", () => {
    const array = [1, 2, 3, 4, 5, 6, 7];
    const tree = Tree(array);
    expect(() => tree.preOrderForEach()).toThrow("Callback is required");
  });
  test("postOrderForEach with no callback", () => {
    const array = [1, 2, 3, 4, 5, 6, 7];
    const tree = Tree(array);
    expect(() => tree.postOrderForEach()).toThrow("Callback is required");
  });
});

test('height method', () => {
  const array = [1, 2, 3, 4, 5, 6, 7];
  const tree = Tree(array);
  expect(tree.height(2)).toBe(1);
});

test('height method for non-existent value', () => {
  const array = [1, 2, 3, 4, 5, 6, 7];
  const tree = Tree(array);
  expect(tree.height(10)).toBe(undefined);
});

test('depth method', () => {
  const array = [1, 2, 3, 4, 5, 6, 7];
  const tree = Tree(array);
  expect(tree.depth(5)).toBe(2);
});

test('depth method for non-existent value', () => {
  const array = [1, 2, 3, 4, 5, 6, 7];
  const tree = Tree(array);
  expect(tree.depth(10)).toBe(undefined);
});

test('isBalanced method', () => {
  const array = [1, 2, 3, 4, 5, 6, 7];
  const tree = Tree(array);
  expect(tree.isBalanced()).toBe(true);
});

test('Rebalance method', () => {
  const array = [1, 2, 3, 4, 5, 6, 7];
  const tree = Tree(array);
    tree.insert(tree.getRoot(), 8);
    tree.insert(tree.getRoot(), 9);
    tree.insert(tree.getRoot(), 10);
    tree.rebalance();
    expect(tree.isBalanced()).toBe(true);
});