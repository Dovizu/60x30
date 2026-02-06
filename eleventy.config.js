import pluginWebc from "@11ty/eleventy-plugin-webc";

export default function (eleventyConfig) {
	eleventyConfig.setInputDirectory('src');
	eleventyConfig.setOutputDirectory('dist');
    eleventyConfig.addPlugin(pluginWebc);
}

export const config = {
  htmlTemplateEngine: "webc",
};