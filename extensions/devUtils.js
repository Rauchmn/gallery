class devUtils {
  getInfo() {
    return {
      id: 'devUtils',
      name: 'Dev Utilities',
      blocks: [
        {
          blockType: Scratch.BlockType.LABEL,
          text: 'In developement!'
        },
        {
          opcode: 'strictEqual',
          blockType: Scratch.BlockType.BOOLEAN,
          text: '[x] === [y]',
          arguments: {
              x: {
                type: Scratch.ArgumentType.STRING  
              },
              y: {
                type: Scratch.ArgumentType.STRING  
              }
          }
        },
        {
          opcode: 'looseEqual',
          blockType: Scratch.BlockType.BOOLEAN,
          text: '[x] == [y]',
          arguments: {
              x: {
                type: Scratch.ArgumentType.STRING  
              },
              y: {
                type: Scratch.ArgumentType.STRING  
              }
          }
        },
        {
          opcode: 'dateNow',
          blockType: Scratch.BlockType.REPORTER,
          text: 'Date.now()'
        }
      ]
    };
  }

  strictEqual(args) {
    return args.x === args.y;
  } looseEqual(args) {
      return args.x == args.y;
  } dateNow() {
    return Date.now();
  }
}

Scratch.extensions.register(new devUtils());
