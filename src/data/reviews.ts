export const testimonials: readonly {
  name: string
  rating: number
  text: string
  highlight: string
}[] = [
  {
    name: 'Darryl Luke',
    rating: 5,
    text: "After a hailstorm came through last year, I called a few contractors to see if I had enough roof damage to file a claim. They all said there was some damage, but not enough to hassle with State Farm. That's when I called Ryan, and he said that he specializes in harder to approve claims. Am I glad I did. He was successful in getting me a new roof with no cost to me except for my deductible. Even a year later they came back to fix a piece on the soffit that popped out. They want you to be 100% satisfied. All in all I'm really happy with everything Ryan did for me and I highly recommend Infinite Renovations!",
    highlight: 'New roof approved — paid only the deductible',
  },
  {
    name: 'Jennifer Atienza',
    rating: 5,
    text: "Ryan worked hard in getting approval from our insurance to have our sidings, roof and gutters renovated. He didn't give up and continuously provide proof that our home needs serious renovations. He is good to work with since he will constantly follow up with you on any updates needed to be reported. He is very professional and knowledgeable as well.",
    highlight: 'Insurance approved — roof, siding & gutters',
  },
  {
    name: 'Battle Field',
    rating: 5,
    text: 'My wife and I are so happy we chose Infinite Renovations. Ryan was thoughtful, thorough and very professional. He walked me through everything I needed to know about the claim and the repairs needed. We are very happy with our roof & gutter repairs / replacement. We completely recommend Ryan & Infinite Renovations.',
    highlight: 'Thoughtful guidance through the entire claim process',
  },
  {
    name: 'Chris Medina',
    rating: 5,
    text: 'I hired Ryan to do some minor renovation work on a small bathroom requiring replacing door, subfloor and resetting the toilet. Communication was great which is odd in my experience when dealing with contractors. Once he got started, he finished in a timely manner and kept me up to date. He had attention to detail and cared about his work as if it was his own house. Would definitely hire again.',
    highlight: 'Outstanding communication — finished on time',
  },
  {
    name: 'Effie Hubahib',
    rating: 5,
    text: "I'm grateful we chose Infinite Renovations for our roof and siding. Ryan and his team inspected our property and identified damage, leading to an approved insurance claim for a new roof, gutters, and window wraps at no cost. They were professional, informative, and efficient. Our home looks amazing. Thank you, Ryan and Infinite Renovations!",
    highlight: 'Roof, gutters & window wraps — zero out-of-pocket',
  },
  {
    name: 'Lo LoPresto',
    rating: 5,
    text: 'Ryan did a great job putting in my new front door. He was easy to contact to discuss the project and schedule and then explained it all through the project. He was polite and professional and I am very pleased with how my new door looks! Several people have already asked me for his information. Will continue to recommend!',
    highlight: 'So impressed — neighbors are already asking for his info',
  },
]
export const reviews = testimonials.slice(0, 3)
