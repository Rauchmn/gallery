// An extension for URI encoding and URI decoding.
class URI {
  getInfo() {
    return {
      id: 'URIencode',
      name: 'URI Encoding',
      blocks: [
        {
          opcode: 'encode',
          blockType: Scratch.BlockType.REPORTER,
          text: 'encode [text]',
          arguments: {
              text: {
                  type: Scratch.ArgumentType.STRING,
                  defaultValue: 'hello world'
              }
          }
        },
        {
          opcode: 'decode',
          blockType: Scratch.BlockType.REPORTER,
          text: 'decode [encoded]',
          arguments: {
              encoded: {
                  type: Scratch.ArgumentType.STRING,
                  defaultValue: 'hello%20world'
              }
          }
        }
      ]
    };
  }

  encode(args) {
    return encodeURI(args.text);
  } decode(args) {
      return decodeURI(args.encoded);
  }
}

Scratch.extensions.register(new URI());
