class colorhex {
  getInfo() {
    return {
      id: 'colorHex',
      name: 'Color',
      blocks: [
        {
          opcode: 'getColor',
          blockType: Scratch.BlockType.REPORTER,
          text: 'get [color]',
          arguments: {
              color: {
                  type: Scratch.ArgumentType.COLOR
            }
          }
        }
      ]
    };
  }

  getColor(args) {
    return args.color;
  }
}

Scratch.extensions.register(new colorhex());
