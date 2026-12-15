class pixelsInside {
  getInfo() {
    return {
      id: 'pixelsInside',
      name: 'Pixels inside things',
      blocks: [
        {
          opcode: 'getWindow',
          blockType: Scratch.BlockType.REPORTER,
          text: 'get pixels inside window'
        },
        {
          opcode: 'getScreen',
          blockType: Scratch.BlockType.REPORTER,
          text: 'get pixels inside screen'
        }
      ]
    };
  }
  getWindow() {
    return window.inner.width * window.inner.height;
  } getScreen() {
    return window.screen.width * window.screen.height;
  }
}

Scratch.extensions.register(new pixelsInside());
