
const createQueue = (items = []) => {
  const queue = [...items];
  return {
    enqueue(...item) {
      if (item) {
        queue.push(...item);
      }
    },

    dequeue() {
      return queue.shift();
    },

    getQueue() {
      return queue;
    },
  }
};

const isMangoSeller = (name) => {
  return name[name.length - 1] === 'm';
}

const graph = {}

graph['you'] = ['alice', 'bob', 'claire'];
graph['bob'] = ['anuj', 'peggy'];
graph['alice'] = ['peggy'];
graph['claire'] = ['thom', 'jonny'];
graph['anuj'] = [];
graph['peggy'] = [];
graph['thom'] = [];
graph['johny'] = [];


function findMangoSeller() {
  const searchQueue = createQueue(graph['you']);
  const searched = [];

  while (searchQueue.getQueue().length > 0) {
    const person = searchQueue.dequeue();

    if (!searched.includes(person)) {
      if (isMangoSeller(person)) {
        console.log(`${person} is a mango seller!`);
        return person;
      }

      if (graph[person]?.length > 0) {
        searchQueue.enqueue(...graph[person]);
      }

      searched.push(person);
    }
  }

  return false;
}

const result = findMangoSeller();
console.log({ result });

