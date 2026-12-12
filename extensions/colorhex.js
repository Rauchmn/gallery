class colorhex {
  getInfo() {
    return {
      id: 'colorHex',
      name: 'Color Hex',
      blocks: [
        {
          opcode: 'GetcolorHex',
          blockType: Scratch.BlockType.REPORTER,
          text: 'get [color] hex',
          arguments: {
              color: {
                  type: Scratch.ArgumentType.COLOR
            }
          }
        }
      ]
    };
  }

  GetcolorHex(args) {
    return args.color;
  }
}

Scratch.extensions.register(new colorhex());
