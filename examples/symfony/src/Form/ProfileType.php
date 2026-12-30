<?php

declare(strict_types=1);

namespace App\Form;

use App\Entity\User;
use App\Enum\Gender;
use Symfony\Component\Form\AbstractType;
use Symfony\Component\Form\Extension\Core\Type\ChoiceType;
use Symfony\Component\Form\Extension\Core\Type\TextType;
use Symfony\Component\Form\FormBuilderInterface;
use Symfony\Component\OptionsResolver\OptionsResolver;

/**
 * Profil : mémo anti-phishing et genre, tous deux optionnels.
 * Le mémo se renseigne ici, pas à l'inscription (inscription légère).
 *
 * @extends AbstractType<User>
 */
class ProfileType extends AbstractType
{
    public function buildForm(FormBuilderInterface $builder, array $options): void
    {
        $builder
            ->add('antiPhishingMemo', TextType::class, [
                'label' => 'Mémo anti-phishing',
                'required' => false,
                'help' => 'Un terme que vous seul connaissez. Il apparaîtra '
                    . 'dans nos e-mails pour vous aider à les reconnaître. '
                    . 'Ne le communiquez à personne.',
                'attr' => ['maxlength' => 120, 'autocomplete' => 'off'],
            ])
            ->add('gender', ChoiceType::class, [
                'label' => 'Genre',
                'required' => false,
                'placeholder' => 'Non renseigné',
                'choices' => Gender::cases(),
                'choice_label' => static fn (Gender $g): string => $g->label(),
                'choice_value' => static fn (?Gender $g): ?string => $g?->value,
            ]);
    }

    public function configureOptions(OptionsResolver $resolver): void
    {
        $resolver->setDefaults(['data_class' => User::class]);
    }
}
