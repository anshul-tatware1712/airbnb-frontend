const TOOL_DIRECTIVE = /^\s*(eslint|@ts-|prettier-ignore)/;

const noComments = {
  meta: {
    type: "suggestion",
    schema: [],
    messages: { noComments: "Comments are not allowed. Express intent through names, types and small functions." },
  },
  create(context) {
    return {
      Program() {
        for (const comment of context.sourceCode.getAllComments()) {
          if (TOOL_DIRECTIVE.test(comment.value)) continue;
          context.report({ loc: comment.loc, messageId: "noComments" });
        }
      },
    };
  },
};

const localPlugin = { rules: { "no-comments": noComments } };

export default localPlugin;
