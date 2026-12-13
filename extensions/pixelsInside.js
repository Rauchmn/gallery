class pixelsInside {
  getInfo() {
    return {
      id: 'pixelsInsideScreen',
      name: 'Pixels inside screen',
      blocks: [
        {
          opcode: 'get',
          blockType: Scratch.BlockType.REPORTER,
          text: 'get pixels inside screen'
        }
      ]
    };
  }
  // It may go to infinity at anytime.
  get() {
    return window.screen.width * window.screen.height;
  }
}

Scratch.extensions.register(new pixelsInside());
