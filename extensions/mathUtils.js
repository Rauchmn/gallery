class MathUtils {
  getInfo() {
    return {
      id: 'MathUtils',
      name: 'Math Utilities',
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
        }
      ]
    };
  }

  strictEqual(args) {
    return args.x === args.y;
  } looseEqual(args) {
      return args.x == args.y
  }
}

Scratch.extensions.register(new MathUtils());
