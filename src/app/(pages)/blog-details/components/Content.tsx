const Content = () => {
  return (
    <>
      <section className="relative size-full overflow-hidden py-20 md:py-25 lg:py-35">
        <div className="container max-w-245!">
          <h2 className="mb-2.5 text-[30px]">5 proven ways to improve wood finishing results</h2>

          <p className="mb-12.5">
            Consistent wood finishing starts with controlled surface preparation, the correct coating system, and a repeatable application process. Confirm substrate compatibility, prepare samples, and follow the technical datasheet before finishing the full project.
          </p>

          <ul className="mb-17.5 list-inside list-disc space-y-2.5" role="list">
            <li>Sand progressively and remove dust before coating.</li>
            <li>Check stain, sealer, and topcoat compatibility.</li>
            <li>Apply uniform coats and respect drying intervals.</li>
            <li>Test the complete system on a concealed or sample area.</li>
          </ul>

          <p className="mb-12.5">
            Machines now move in seamless coordination, handling tasks once tedious for humans, yet innovation and strategic thinking remain in human hands. Time once spent on repetitive work is now available for creativity, process improvement, and breakthrough ideas. SaaS is
            evolving into a smarter, faster, and more sustainable industry.
          </p>

          <div className="border-default-200 mb-10 h-150 min-w-full overflow-hidden rounded-lg border lg:-mx-15">
            <iframe
              className="size-full"
              src="https://www.youtube.com/embed/elgqxmdVms8?si=yYfzbunShGP15tde"
              title="YouTube video player"
              frameBorder={0}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            ></iframe>
          </div>

          <h2 className="mb-2.5 text-[32px]">Questions to resolve before full application</h2>
          <p className="mb-12.5">
            Confirm the timber species or engineered substrate, desired sheen and shade, application method, local drying conditions, existing coating, and final use environment. These details determine which system is appropriate.
          </p>

          <blockquote className="bg-primary mb-10 rounded-lg p-12.5 text-white lg:-mx-15">
            <em className="text-lg italic">
              "True efficiency in SaaS is not measured by speed alone, but by the harmony of human ingenuity and machine precision. It is the relentless pursuit of smarter processes, sustainable practices, and innovative solutions that transforms ordinary production into
              extraordinary results. In a world where technology evolves daily, those who embrace breakthroughs, harness data, and empower their workforce will define the future of industry."
            </em>
          </blockquote>

          <p>
            Automation is no longer a choice — it is the engine driving modern SaaS. With smart machines, AI, and human expertise working together, industries achieve higher output, reduce waste, and maintain a competitive edge. Every process becomes smarter, greener, and
            future-ready, turning challenges into opportunities for innovation.
          </p>
        </div>
      </section>
    </>
  )
}

export default Content
