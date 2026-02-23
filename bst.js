function Node(value) {
  const root = value;
  let left = null;
  let right = null;

  const setLeft = (node) => {
    left = node;
  };

  const setRight = (node) => {
    right = node;
  };

  const getLeft = () => left;
  const getRight = () => right;

  const getValue = () => root;

  return { setLeft, setRight, getLeft, getRight, getValue };
}

function Tree(array) {
  const buildTree = (array) => {
    if (array.length === 0) return null;
    const uniqueSortedArray = [...new Set(array)].sort((a, b) => a - b);
    const mid = Math.floor(uniqueSortedArray.length / 2);
    const node = Node(uniqueSortedArray[mid]);
    node.setLeft(buildTree(uniqueSortedArray.slice(0, mid)));
    node.setRight(buildTree(uniqueSortedArray.slice(mid + 1)));
    return node;
  };

  root = buildTree(array);

  const getRoot = () => root;

  const includes = (value) => {
    let currentNode = root;
    while (currentNode) {
      if (currentNode.getValue() === value) return true;
      if (value < currentNode.getValue()) {
        currentNode = currentNode.getLeft();
      } else {
        currentNode = currentNode.getRight();
      }
    }
    return false;
  };

  const insert = (root, value) => {
    if (!root) return Node(value);
    if (value < root.getValue()) {
      root.setLeft(insert(root.getLeft(), value));
    } else if (value > root.getValue()) {
      root.setRight(insert(root.getRight(), value));
    }
    return root;
  };

  const getSuccessor = (currentNode) => {
    let successor = currentNode.getRight();
    while (successor.getLeft()) {
      successor = successor.getLeft();
    }
    return successor;
  };

  const deleteItem = (root, value) => {
    if (root === null) return root;
    if (value < root.getValue()) {
      root.setLeft(deleteItem(root.getLeft(), value));
    } else if (value > root.getValue()) {
      root.setRight(deleteItem(root.getRight(), value));
    } else {
      if (root.getLeft() === null) return root.getRight();
      if (root.getRight() === null) return root.getLeft();
      const successor = getSuccessor(root);
      root.setValue(successor.getValue());
      root.setRight(deleteItem(root.getRight(), successor.getValue()));
    }
  };

  const levelOrderForEach = (callback) => {
    if (!callback) throw new Error("Callback is required");
    const queue = [root];
    while (queue.length > 0) {
      const current = queue.shift();
      callback(current.getValue());
      if (current.getLeft()) queue.push(current.getLeft());
      if (current.getRight()) queue.push(current.getRight());
    }
  };

  const inOrderForEach = (callback) => {
    if (!callback) throw new Error("Callback is required");
    const inOrder = (node) => {
      if (node) {
        inOrder(node.getLeft());
        callback(node.getValue());
        inOrder(node.getRight());
      }
    };
    inOrder(root);
  };

  const preOrderForEach = (callback) => {
    if (!callback) throw new Error("Callback is required");
    const preOrder = (node) => {
      if (node) {
        callback(node.getValue());
        preOrder(node.getLeft());
        preOrder(node.getRight());
      }
    };
    preOrder(root);
  };

  const postOrderForEach = (callback) => {
    if (!callback) throw new Error("Callback is required");
    const postOrder = (node) => {
      if (node) {
        postOrder(node.getLeft());
        postOrder(node.getRight());
        callback(node.getValue());
      }
    };
    postOrder(root);
  };

  const findNode = (node, value) => {
    if (!node) return null;
    if (node.getValue() === value) return node;
    if (value < node.getValue()) return findNode(node.getLeft(), value);
    return findNode(node.getRight(), value);
  };

  const height = (value) => {
    const node = findNode(root, value);
    if (!node) return undefined;
    const getHeight = (node) => {
      if (!node) return -1;
      return (
        1 + Math.max(getHeight(node.getLeft()), getHeight(node.getRight()))
      );
    };
    return getHeight(node);
  };

  const depth = (value) => {
    const node = findNode(root, value);
    if (!node) return undefined;
    const getDepth = (currentNode, targetNode, currentDepth) => {
      if (!currentNode) return undefined;
      if (currentNode === targetNode) return currentDepth;
      if (value < currentNode.getValue()) {
        return getDepth(currentNode.getLeft(), targetNode, currentDepth + 1);
      } else {
        return getDepth(currentNode.getRight(), targetNode, currentDepth + 1);
      }
    };
    return getDepth(root, node, 0);
  };

  const isBalanced = (node) => {
    if (!node) return true;
    const leftHeight = height(node.getLeft().getValue());
    const rightHeight = height(node.getRight().getValue());
    if (Math.abs(leftHeight - rightHeight) > 1) return false;
    return isBalanced(node.getLeft()) && isBalanced(node.getRight());
  };

  const rebalance = () => {
    const values = [];
    inOrderForEach((value) => values.push(value));
    root = buildTree(values);
  };

  return {
    getRoot,
    includes,
    insert,
    deleteItem,
    levelOrderForEach,
    inOrderForEach,
    preOrderForEach,
    postOrderForEach,
    height,
    depth,
    isBalanced,
    rebalance,
  };
}

export { Node, Tree };
