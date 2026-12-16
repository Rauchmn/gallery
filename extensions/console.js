class consoleExt {
  getInfo() {
    return {
      id: 'consoleExt',
      name: 'Console',
      blocks: [
        {
          opcode: 'hello',
          blockType: Scratch.BlockType.COMMAND,
          text: 'console.log([LOG])',
          arguments: {
              LOG: {
                  type: Scratch.ArgumentType.STRING
              }
          }
        }
      ]
    };
  }

  hello(args) {
    console.log(args.LOG);
  }
}

Scratch.extensions.register(new consoleExt());
