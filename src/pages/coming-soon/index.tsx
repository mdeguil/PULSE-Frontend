import ArrowLink from '../../components/ui/ArrowLink'
import PageHeader from '../../components/ui/PageHeader'
import StateMessage from '../../components/ui/StateMessage'

interface ComingSoonPageProps {
  title: string
  highlight: string
}

export default function ComingSoonPage({ title, highlight }: ComingSoonPageProps) {
  return (
    <>
      <PageHeader title={title} highlight={highlight} subtitle="Cet écran arrive bientôt." />
      <div className="mt-[27px]">
        <StateMessage action={<ArrowLink href="/">Retour à mon espace</ArrowLink>}>
          Cette page n’est pas encore disponible.
        </StateMessage>
      </div>
    </>
  )
}
