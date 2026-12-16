class consoleExt {
  getInfo() {
    return {
      id: 'consoleExt',
      name: 'Console',
      blocks: [
        {
          opcode: 'log',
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

  log(args) {
    console.log(args.LOG);
  }
}

Scratch.extensions.register(new consoleExt());
