const assert = require("assert");
const TextileTransformer = require("../index");

describe("props and body", function () {
    it("get props", function () {
        let source = `---
            a: some
            b: props
            c:
                - in yaml
                - format
            ---

            Hello _textile_ content.
        `;
        let transformer = new TextileTransformer();
        assert.deepEqual(transformer.parse(source), {
            a: "some",
            b: "props",
            c: ["in yaml", "format"],
            body: "<p>Hello <em>textile</em> content.</p>",
        });
    });

    it("keeps YAML 1.1 value types", function () {
        let source = `---
date: 2020-06-01
base: &base
    draft: true
post:
    <<: *base
    answer: yes
---

Hello`;
        assert.deepStrictEqual(new TextileTransformer().parse(source), {
            date: new Date("2020-06-01"),
            base: {draft: true},
            post: {draft: true, answer: "yes"},
            body: "<p>Hello</p>",
        });
    });
});
